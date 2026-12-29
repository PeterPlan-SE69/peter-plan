terraform {
  required_version = ">= 1.5.0"

  # bucket, key และ region ถูกส่งตอน init จาก workflow (-backend-config)
  backend "s3" {}

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }

}
provider "aws" {
  region = "ap-southeast-7"

}
