output "vpc_id" {
  description = "MediConnect VPC ID"
  value       = aws_vpc.main.id
}

output "subnet_id" {
  description = "Public subnet ID"
  value       = aws_subnet.public.id
}

output "security_group_id" {
  description = "Web security group ID"
  value       = aws_security_group.web.id
}

output "s3_bucket_name" {
  description = "Release artifact bucket"
  value       = aws_s3_bucket.artifacts.id
}
output "ec2_instance_id" {
  description = "MediConnect EC2 instance ID"
  value       = aws_instance.web.id
}

output "ec2_public_ip" {
  description = "MediConnect EC2 public IP"
  value       = aws_instance.web.public_ip
}

output "website_url" {
  description = "MediConnect website URL"
  value       = "http://${aws_instance.web.public_ip}"
}
output "ec2_instance_profile" {
  description = "EC2 instance profile"
  value       = data.aws_iam_instance_profile.mediconnect.name
}

output "aws_region" {
  description = "Deployment region"
  value       = var.aws_region
}
