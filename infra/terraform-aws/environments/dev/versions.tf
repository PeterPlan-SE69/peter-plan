terraform {
  required_version = ">= 1.5.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }

}
provider "aws" {
  region = "ap-southeast-7"
  # ถ้าใช้ profile แยกตาม env ให้ใส่เพิ่ม เช่น:
  # profile = "dev"
  profile = "terraform-user"
  assume_role {
    role_arn     = "arn:aws:iam::624586968287:role/Terraform-role"
    session_name = "terraform-dev-session"
  }
}
