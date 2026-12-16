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