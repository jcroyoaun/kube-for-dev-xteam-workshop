locals {
  # Global settings
  region = "us-east-1"
  env    = "demo"

  # DNS configuration
  dns = {
    subdomain             = "demo"
    parent_domain         = "jcroyoaun.com"
    parent_hosted_zone_id = "Z0018433153XTHTE2Z3K1"  # Your existing jcroyoaun.com hosted zone
    create_delegation_set = false
  }

  # ECR configuration
  ecr = {
    repositories = {
      # Frontend applications
      frontend = {
        image_tag_mutability = "MUTABLE"
        scan_on_push        = true
        encryption_type     = "AES256"
        lifecycle_policy = jsonencode({
          rules = [
            {
              rulePriority = 1
              description  = "Keep last 10 images"
              selection = {
                tagStatus     = "tagged"
                tagPrefixList = ["v"]
                countType     = "imageCountMoreThan"
                countNumber   = 10
              }
              action = {
                type = "expire"
              }
            },
            {
              rulePriority = 2
              description  = "Delete untagged images older than 1 day"
              selection = {
                tagStatus   = "untagged"
                countType   = "sinceImagePushed"
                countUnit   = "days"
                countNumber = 1
              }
              action = {
                type = "expire"
              }
            }
          ]
        })
      }

      # Backend applications
      backend = {
        image_tag_mutability = "MUTABLE"
        scan_on_push        = true
        encryption_type     = "AES256"
        lifecycle_policy = jsonencode({
          rules = [
            {
              rulePriority = 1
              description  = "Keep last 10 images"
              selection = {
                tagStatus     = "tagged"
                tagPrefixList = ["v"]
                countType     = "imageCountMoreThan"
                countNumber   = 10
              }
              action = {
                type = "expire"
              }
            }
          ]
        })
      }

      # Worker/Job applications
      worker = {
        image_tag_mutability = "MUTABLE"
        scan_on_push        = true
        encryption_type     = "AES256"
      }
    }
  }

  # VPC configuration
  vpc = {
    cidr                    = "10.24.0.0/16"

    # Public Subnet configuration
    public_subnets          = ["10.24.0.0/24", "10.24.1.0/24"]
    azs                     = ["a", "b"]

    # Private Subnet configuration
    private_subnets = {
      private_1 = {
        cidr = cidrsubnet("10.24.0.0/16", 4, 1)
        az   = "a"
      }
      private_2 = {
        cidr = cidrsubnet("10.24.0.0/16", 4, 2)
        az   = "b"
      }
    }

    # Isolated (DB) subnet configuration
    create_isolated_subnets = true
    isolated_subnet_cidrs   = ["10.24.48.0/24", "10.24.49.0/24"]
    
  }

  # EKS configuration
  eks = {
    cluster_name       = "${local.env}-eks-cluster"
    kubernetes_version = "1.33"
    
    # Node group settings
    node_group = {
      name           = "initial"
      instance_types = ["m6a.large"]
      capacity_type  = "SPOT"
      scaling_config = {
        desired_size = 2
        max_size     = 3
        min_size     = 1
      }
      disk_size = 50
      ami_type  = "AL2023_x86_64_STANDARD" 
    }

    # Access configuration
    access = {
      endpoint_private_access = true
      endpoint_public_access  = true
      public_access_cidrs     = ["0.0.0.0/0"]
      cluster_admin_arns = [
        "arn:aws:iam::${data.aws_caller_identity.current.account_id}:user/iamadmin"
      ]
    }

    # Logging configuration
    logging = {
      enable_cluster_logging = false
      cluster_log_types      = []
      log_retention_days     = 30
    }

    # Addon versions
    addon_versions = {
      "coredns"                = "v1.11.4-eksbuild.2"
      "vpc-cni"                = "v1.19.2-eksbuild.1"
      "kube-proxy"             = "v1.32.0-eksbuild.2"
      "eks-pod-identity-agent" = "v1.3.4-eksbuild.1"
    }

    # Helm chart versions
    helm_chart_versions = {
      aws_load_balancer_controller = "1.10.1"
      external_dns                 = "1.15.0"
    }

    # Pod identity associations (for custom services)
    pod_identity_associations = {
      
    }


    # Helm charts (for custom services)
    helm_charts = {
      metrics_server = {
        repository     = "https://kubernetes-sigs.github.io/metrics-server"
        chart          = "metrics-server"
        version        = "3.12.2"
        namespace      = "kube-system"
        values_content = yamlencode({
          defaultArgs = [
            "--cert-dir=/tmp",
            "--kubelet-preferred-address-types=InternalIP,ExternalIP,Hostname",
            "--kubelet-use-node-status-port",
            "--metric-resolution=15s",
            "--secure-port=10250"
          ]
        })
      }
    }
  }
}
