# ---------------------------------------------------------------------------
# Security group: PUBLIC EC2
#   Inbound: only what is listed in var.public_ingress_rules
#   Outbound: all
# ---------------------------------------------------------------------------
resource "aws_security_group" "public" {
  name        = "${var.name}-public-ec2-sg"
  description = "Security group for the public EC2"
  vpc_id      = var.vpc_id

  tags = merge(var.tags, {
    Name = "${var.name}-public-ec2-sg"
  })
}

locals {
  # Flatten each rule's cidr_blocks into one entry per (rule, cidr) pair
  public_ingress_flat = {
    for pair in flatten([
      for idx, rule in var.public_ingress_rules : [
        for cidr in rule.cidr_blocks : {
          key         = "${idx}-${replace(cidr, "/", "_")}"
          description = rule.description
          protocol    = rule.protocol
          from_port   = rule.from_port
          to_port     = rule.to_port
          cidr        = cidr
        }
      ]
    ]) : pair.key => pair
  }
}

resource "aws_vpc_security_group_ingress_rule" "public" {
  for_each = local.public_ingress_flat

  security_group_id = aws_security_group.public.id
  description       = each.value.description
  ip_protocol       = each.value.protocol
  from_port         = each.value.from_port
  to_port           = each.value.to_port
  cidr_ipv4         = each.value.cidr

  tags = merge(var.tags, {
    Name = "${var.name}-public-ec2-ingress-${each.key}"
  })
}

resource "aws_vpc_security_group_egress_rule" "public_all" {
  security_group_id = aws_security_group.public.id
  description       = "Allow all outbound"
  ip_protocol       = "-1"
  cidr_ipv4         = "0.0.0.0/0"

  tags = merge(var.tags, {
    Name = "${var.name}-public-ec2-egress-all"
  })
}

# ---------------------------------------------------------------------------
# Security group: PRIVATE EC2
#   Inbound: SSH (22) from within the VPC only
#   Outbound: all (reaches the internet via NAT Gateway)
# ---------------------------------------------------------------------------
resource "aws_security_group" "private" {
  name        = "${var.name}-private-ec2-sg"
  description = "Security group for the private EC2"
  vpc_id      = var.vpc_id

  tags = merge(var.tags, {
    Name = "${var.name}-private-ec2-sg"
  })
}

resource "aws_vpc_security_group_ingress_rule" "private_ssh_from_vpc" {
  security_group_id = aws_security_group.private.id
  description       = "SSH from within the VPC"
  ip_protocol       = "tcp"
  from_port         = 22
  to_port           = 22
  cidr_ipv4         = var.vpc_cidr_block

  tags = merge(var.tags, {
    Name = "${var.name}-private-ec2-ssh-from-vpc"
  })
}

resource "aws_vpc_security_group_egress_rule" "private_all" {
  security_group_id = aws_security_group.private.id
  description       = "Allow all outbound"
  ip_protocol       = "-1"
  cidr_ipv4         = "0.0.0.0/0"

  tags = merge(var.tags, {
    Name = "${var.name}-private-ec2-egress-all"
  })
}

# ---------------------------------------------------------------------------
# Public EC2 (in public subnet, has a public IP)
# ---------------------------------------------------------------------------
resource "aws_instance" "public" {
  ami                         = var.ami_id
  instance_type               = var.public_instance_type
  subnet_id                   = var.public_subnet_id
  vpc_security_group_ids      = [aws_security_group.public.id]
  associate_public_ip_address = true
  key_name                    = var.key_name

  root_block_device {
    volume_size = var.public_root_volume_size
    volume_type = "gp3"
    encrypted   = true
  }

  tags = merge(var.tags, {
    Name = "${var.name}-public-ec2"
    Tier = "public"
  })
}

# ---------------------------------------------------------------------------
# Private EC2 (in private subnet, no public IP)
# ---------------------------------------------------------------------------
resource "aws_instance" "private" {
  ami                         = var.ami_id
  instance_type               = var.private_instance_type
  subnet_id                   = var.private_subnet_id
  vpc_security_group_ids      = [aws_security_group.private.id]
  associate_public_ip_address = false
  key_name                    = var.key_name

  root_block_device {
    volume_size = var.private_root_volume_size
    volume_type = "gp3"
    encrypted   = true
  }

  tags = merge(var.tags, {
    Name = "${var.name}-private-ec2"
    Tier = "private"
  })
}
