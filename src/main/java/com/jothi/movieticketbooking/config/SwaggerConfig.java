package com.jothi.movieticketbooking.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI customOpenAPI() {

        return new OpenAPI()
                .info(
                        new Info()
                                .title("Movie Ticket Booking API")
                                .version("1.0")
                                .description(
                                        "Industry Level Movie Ticket Booking Backend"
                                )
                                .contact(
                                        new Contact()
                                                .name("Jothi Lakshmi")
                                                .email("jothi@example.com")
                                )
                );
    }
}