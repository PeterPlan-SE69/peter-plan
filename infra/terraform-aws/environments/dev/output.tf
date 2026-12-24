# ---------------------------------------------------------------------------
# VPC
# ---------------------------------------------------------------------------
output "vpc_id" {
  description = "ID of the dev VPC."
  value       = module.vpc.vpc_id
}

output "vpc_cidr_block" {
  description = "CIDR block of the dev VPC."
  value       = module.vpc.vpc_cidr_block
}

output "public_subnet_ids" {
  description = "IDs of the public subnets (ordered as the AZs)."
  value       = module.vpc.public_subnet_ids
}

# ---------------------------------------------------------------------------
# EC2 (public)
# ---------------------------------------------------------------------------
output "public_instance_ids" {
  description = "Map of public EC2 instance IDs, keyed by instance name (test_a, test_b)."
  value       = module.ec2.public_instance_ids
}

output "public_instance_public_ips" {
  description = "Map of public IPs of the public EC2 instances, keyed by instance name."
  value       = module.ec2.public_instance_public_ips
}

output "public_instance_private_ips" {
  description = "Map of private IPs of the public EC2 instances, keyed by instance name."
  value       = module.ec2.public_instance_private_ips
}

output "public_security_group_id" {
  description = "Security group ID used by the public EC2 instances."
  value       = module.ec2.public_security_group_id
}
