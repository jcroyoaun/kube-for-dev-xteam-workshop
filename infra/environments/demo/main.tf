
# Data sources
data "aws_caller_identity" "current" {}

# DNS Module
module "dns" {
  source = "../../modules/dns"

  subdomain              = local.dns.subdomain
  parent_domain          = local.dns.parent_domain
  parent_hosted_zone_id  = local.dns.parent_hosted_zone_id
  env                    = local.env
  create_delegation_set  = local.dns.create_delegation_set
}

# ECR Module
module "ecr" {
  source = "../../modules/ecr"

  env          = local.env
  repositories = local.ecr.repositories
}

# VPC Module
module "vpc" {
  source = "../../modules/vpc"

  region                  = local.region
  vpc_cidr               = local.vpc.cidr
  env                    = local.env
  azs                    = local.vpc.azs
  public_subnets         = local.vpc.public_subnets
  private_subnets        = local.vpc.private_subnets
  create_isolated_subnets = local.vpc.create_isolated_subnets
  isolated_subnet_cidrs  = local.vpc.isolated_subnet_cidrs
  cluster_name           = local.eks.cluster_name
}

# EKS Module
module "eks" {
  source = "../../modules/eks"

  # Basic configuration
  region       = local.region
  env          = local.env
  cluster_name = local.eks.cluster_name
  vpc_id       = module.vpc.vpc_id

  # Network configuration
  private_subnet_ids = module.vpc.private_subnet_ids
  public_subnet_ids  = module.vpc.public_subnet_ids

  # Kubernetes configuration
  kubernetes_version = local.eks.kubernetes_version

  # Node group configuration
  node_group_name     = local.eks.node_group.name
  node_instance_types = local.eks.node_group.instance_types
  node_capacity_type  = local.eks.node_group.capacity_type
  node_scaling_config = local.eks.node_group.scaling_config
  node_disk_size      = local.eks.node_group.disk_size
  node_ami_type       = local.eks.node_group.ami_type

  # Pod identity and helm charts
  pod_identity_associations = local.eks.pod_identity_associations
  helm_charts              = local.eks.helm_charts
  helm_chart_versions      = local.eks.helm_chart_versions
  
  # External DNS configuration
  external_dns_domain_filters     = [module.dns.external_dns_domain_filter]
  external_dns_hosted_zone_arns   = [module.dns.external_dns_hosted_zone_arn]

  # Addon versions
  addon_versions = local.eks.addon_versions

  # Access configuration
  endpoint_private_access = local.eks.access.endpoint_private_access
  endpoint_public_access  = local.eks.access.endpoint_public_access
  public_access_cidrs     = local.eks.access.public_access_cidrs
  cluster_admin_arns      = local.eks.access.cluster_admin_arns

  # Logging configuration
  enable_cluster_logging = local.eks.logging.enable_cluster_logging
  cluster_log_types      = local.eks.logging.cluster_log_types
  log_retention_days     = local.eks.logging.log_retention_days
}