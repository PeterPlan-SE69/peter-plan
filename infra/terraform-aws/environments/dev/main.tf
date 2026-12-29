module "vpc" {
  source = "../../modules/vpc"

  name           = "peter-plan-dev"
  vpc_cidr_block = "10.0.0.0/23" # 10.0.0.0 - 10.0.1.255
  azs            = ["ap-southeast-7a", "ap-southeast-7b"]

  # Public subnets only: no private subnet, no NAT gateway
  public_subnet_cidrs  = ["10.0.0.0/26", "10.0.0.64/26"]
  private_subnet_cidrs = []
  enable_nat_gateway   = false
  single_nat_gateway   = true
}

module "ec2" {
  source = "../../modules/ec2"

  name           = "peter-plan-web"
  vpc_id         = module.vpc.vpc_id
  vpc_cidr_block = module.vpc.vpc_cidr_block

  # TODO: กรอก key pair name ถ้าต้องการ SSH (ปล่อย null ได้ถ้าไม่ใช้)
  key_name = "EC2-Web"

  public_instances = {
    # EC2 ตัวที่ 1 อยู่ public subnet AZ a
    WEB_EC2 = {
      subnet_id     = module.vpc.public_subnet_ids[0]
      instance_type = "t3.small"

      # TODO: กรอก AMI ID ให้ตรงกับ region ap-southeast-7 เช่น ami-0123456789abcdef0
      ami_id = "ami-060d2f11f8ff1e162"

      # TODO: ปรับขนาด root disk (GiB) ถ้าต้องการ (ค่า default ของ module = 20)
      root_volume_size = 20

      tags = {}
    }

    # EC2 ตัวที่ 2 อยู่ public subnet AZ b
    DB_EC2 = {
      subnet_id     = module.vpc.public_subnet_ids[1]
      instance_type = "t3.small"

      ami_id           = "ami-060d2f11f8ff1e162"
      root_volume_size = 20

      tags = {}
    }
  }

  # TODO: เพิ่มกฎ inbound ที่ต้องการ เช่น SSH จาก IP ของคุณ
  public_ingress_rules = [
    {
      description = "SSH from my IP"
      from_port   = 22
      to_port     = 22
      protocol    = "tcp"
      cidr_blocks = ["0.0.0.0/0"]
    }
  ]

  tags = {}
}
