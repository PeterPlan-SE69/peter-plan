variable "name" {
  description = "Name prefix used for all EC2 resources (e.g. \"peter-plan-dev\")."
  type        = string
}

variable "vpc_id" {
  description = "VPC ID where the instances and security groups are created (from the vpc module)."
  type        = string
}

variable "vpc_cidr_block" {
  description = "VPC CIDR block. The private instance's security group allows SSH from this range."
  type        = string
}

variable "public_subnet_id" {
  description = "Public subnet ID for the public EC2 (from the vpc module)."
  type        = string
}

variable "private_subnet_id" {
  description = "Private subnet ID for the private EC2 (from the vpc module)."
  type        = string
}

variable "ami_id" {
  description = "AMI ID used for both instances."
  type        = string
}

variable "key_name" {
  description = "Name of an existing EC2 key pair for SSH access. null = no key pair."
  type        = string
  default     = null
}

variable "public_instance_type" {
  description = "Instance type for the public EC2 (e.g. \"t3.micro\")."
  type        = string
}

variable "private_instance_type" {
  description = "Instance type for the private EC2 (e.g. \"t3.micro\")."
  type        = string
}

variable "public_root_volume_size" {
  description = "Root EBS volume size in GiB for the public EC2."
  type        = number
  default     = 20
}

variable "private_root_volume_size" {
  description = "Root EBS volume size in GiB for the private EC2."
  type        = number
  default     = 20
}

variable "public_ingress_rules" {
  description = <<-EOT
    Inbound rules for the public EC2's security group. Example:
    [
      { description = "SSH", from_port = 22,  to_port = 22,  protocol = "tcp", cidr_blocks = ["203.0.113.10/32"] },
      { description = "HTTP", from_port = 80, to_port = 80,  protocol = "tcp", cidr_blocks = ["0.0.0.0/0"] },
    ]
  EOT
  type = list(object({
    description = string
    from_port   = number
    to_port     = number
    protocol    = string
    cidr_blocks = list(string)
  }))
  default = []
}

variable "tags" {
  description = "Extra tags applied to every resource."
  type        = map(string)
  default     = {}
}
