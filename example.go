package main

import "context"

type AppService struct {
}

func (s *AppService) ServiceStartup(ctx *context.Context) error {
	return nil
}
