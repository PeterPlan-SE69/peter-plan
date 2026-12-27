output "public_instance_ids" {
  description = "Map of public EC2 instance IDs, keyed by the public_instances key."
  value       = { for k, v in aws_instance.public : k => v.id }
}

output "public_instance_public_ips" {
  description = "Map of public IPs of the public EC2 instances, keyed by the public_instances key."
  value       = { for k, v in aws_instance.public : k => v.public_ip }
}

output "public_instance_private_ips" {
  description = "Map of private IPs of the public EC2 instances, keyed by the public_instances key."
  value       = { for k, v in aws_instance.public : k => v.private_ip }
}

output "private_instance_ids" {
  description = "Map of private EC2 instance IDs, keyed by the private_instances key."
  value       = { for k, v in aws_instance.private : k => v.id }
}

output "private_instance_private_ips" {
  description = "Map of private IPs of the private EC2 instances, keyed by the private_instances key."
  value       = { for k, v in aws_instance.private : k => v.private_ip }
}

output "public_security_group_id" {
  description = "Security group ID of the public EC2 instances (null if none are defined)."
  value       = one(aws_security_group.public[*].id)
}

output "private_security_group_id" {
  description = "Security group ID of the private EC2 instances (null if none are defined)."
  value       = one(aws_security_group.private[*].id)
}
