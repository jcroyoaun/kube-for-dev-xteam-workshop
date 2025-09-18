
output "vpc_id" {
  description = "ID of the VPC"
  value       = module.vpc.vpc_id
}

output "vpc_cidr_block" {
  description = "CIDR block of the VPC"
  value       = module.vpc.vpc_cidr_block
}

output "public_subnet_ids" {
  description = "List of IDs of the public subnets"
  value       = module.vpc.public_subnet_ids
}

output "private_subnet_ids" {
  description = "List of IDs of the private subnets"
  value       = module.vpc.private_subnet_ids
}

output "isolated_subnet_ids" {
  description = "List of IDs of the isolated subnets"
  value       = module.vpc.isolated_subnet_ids
}

output "nat_gateway_ip" {
  description = "Elastic IP of the NAT Gateway"
  value       = module.vpc.nat_gateway_ip
}

output "cluster_name" {
  description = "EKS cluster name"
  value       = module.eks.cluster_name
}

output "cluster_endpoint" {
  description = "EKS cluster endpoint"
  value       = module.eks.cluster_endpoint
}

output "kubectl_config_command" {
  description = "Command to configure kubectl"
  value       = module.eks.kubectl_config_command
}

# DNS outputs
output "domain_name" {
  description = "The domain name of the hosted zone"
  value       = module.dns.domain_name
}

output "hosted_zone_id" {
  description = "The hosted zone ID"
  value       = module.dns.hosted_zone_id
}

output "name_servers" {
  description = "Name servers for the domain (update your domain registrar with these)"
  value       = module.dns.name_servers
}

# TLS Certificate outputs
output "certificate_arn" {
  description = "The ARN of the TLS certificate for jcroyoaun.io and *.jcroyoaun.io"
  value       = module.dns.certificate_arn
}

output "certificate_domains" {
  description = "The domains covered by the certificate"
  value       = concat([module.dns.certificate_domain_name], tolist(module.dns.certificate_subject_alternative_names))
}

output "certificate_status" {
  description = "The status of the certificate (should be ISSUED)"
  value       = module.dns.certificate_status
}

# ECR outputs
output "ecr_repository_urls" {
  description = "ECR repository URLs"
  value       = module.ecr.repository_urls
}

output "ecr_docker_login_command" {
  description = "Command to authenticate Docker with ECR"
  value       = module.ecr.docker_login_command
}

output "ecr_registry_url" {
  description = "ECR registry URL"
  value       = module.ecr.registry_url
}

output "ecr_image_uris" {
  description = "Full image URIs for Kubernetes deployments"
  value       = module.ecr.image_uris
}