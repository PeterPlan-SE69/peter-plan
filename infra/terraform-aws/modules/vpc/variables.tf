variable "name" {
  description = "Name prefix used for all VPC resources (e.g. \"peter-plan-dev\")."
  type        = string
}

variable "vpc_cidr_block" {
  description = "CIDR block for the VPC (e.g. \"10.0.0.0/16\")."
  type        = string
}

variable "azs" {
  description = "Availability Zones to use (e.g. [\"ap-southeast-1a\", \"ap-southeast-1b\"])."
  type        = list(string)
}

variable "public_subnet_cidrs" {
  description = "CIDR blocks for public subnets. Must have one entry per AZ, in the same order as var.azs."
  type        = list(string)
  default     = []
}

variable "private_subnet_cidrs" {
  description = "CIDR blocks for private subnets. Must have one entry per AZ, in the same order as var.azs."
  type        = list(string)
  default     = []
}

variable "enable_nat_gateway" {
  description = "Create NAT Gateway(s) so private subnets can reach the internet (outbound only)."
  type        = bool
  default     = true
}

variable "single_nat_gateway" {
  description = "true = one shared NAT Gateway (cheaper). false = one NAT Gateway per AZ (highly available)."
  type        = bool
  default     = true
}

variable "enable_dns_support" {
  description = "Enable DNS support in the VPC."
  type        = bool
  default     = true
}

variable "enable_dns_hostnames" {
  description = "Enable DNS hostnames in the VPC."
  type        = bool
  default     = true
}

variable "tags" {
  description = "Extra tags applied to every resource."
  type        = map(string)
  default     = {}
}
