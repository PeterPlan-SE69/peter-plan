variable "name" {
  type = string
}

variable "vpc_id" {
  type = string
}

variable "vpc_cidr_block" {
  type = string
}

variable "ami_id" {
  type    = string
  default = null
}

variable "key_name" {
  type    = string
  default = null
}

variable "default_public_instance_type" {
  type    = string
  default = "t3.micro"
}

variable "default_private_instance_type" {
  type    = string
  default = "t3.micro"
}

variable "public_instances" {
  description = "Map of public EC2 instances keyed by logical name."
  type = map(object({
    subnet_id        = string
    ami_id           = optional(string)
    instance_type    = optional(string)
    root_volume_size = optional(number)
    tags             = optional(map(string), {})
  }))
  default = {}
}

variable "private_instances" {
  description = "Map of private EC2 instances keyed by logical name."
  type = map(object({
    subnet_id        = string
    ami_id           = optional(string)
    instance_type    = optional(string)
    root_volume_size = optional(number)
    tags             = optional(map(string), {})
  }))
  default = {}
}

variable "public_root_volume_size" {
  type    = number
  default = 20
}

variable "private_root_volume_size" {
  type    = number
  default = 20
}

variable "public_ingress_rules" {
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
  type    = map(string)
  default = {}
}
