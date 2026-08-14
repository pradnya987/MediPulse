package com.hms.security;

import com.hms.security.jwt.JwtAuthenticationEntryPoint;
import com.hms.security.jwt.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import java.util.List;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    private final JwtAuthenticationEntryPoint authenticationEntryPoint;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
                .csrf(csrf -> csrf.disable())

                .cors(Customizer.withDefaults())

                .sessionManagement(session -> session
                        .sessionCreationPolicy(SessionCreationPolicy.STATELESS))

                .exceptionHandling(exception -> exception
                        .authenticationEntryPoint(authenticationEntryPoint))

                .authorizeHttpRequests(auth -> auth

                        // ==================================
                        // Public APIs
                        // ==================================

                        .requestMatchers(
                                "/api/auth/**",
                                "/error")
                        .permitAll()

                        // ==================================
                        // Patient APIs
                        // ==================================

                        .requestMatchers(HttpMethod.POST, "/api/patients/**")
                        .hasAnyRole("ADMIN", "RECEPTIONIST")

                        .requestMatchers(HttpMethod.PUT, "/api/patients/**")
                        .hasAnyRole("ADMIN", "RECEPTIONIST")

                        .requestMatchers(HttpMethod.DELETE, "/api/patients/**")
                        .hasRole("ADMIN")

                        .requestMatchers(HttpMethod.GET, "/api/patients/**")
                        .hasAnyRole(
                                "ADMIN",
                                "RECEPTIONIST",
                                "DOCTOR",
                                "NURSE",
                                "PATIENT"
                        )

                        // ==================================
                        // Doctor APIs
                        // ==================================

                        .requestMatchers(HttpMethod.POST, "/api/doctors/**")
                        .hasRole("ADMIN")

                        .requestMatchers(HttpMethod.PUT, "/api/doctors/**")
                        .hasRole("ADMIN")

                        .requestMatchers(HttpMethod.DELETE, "/api/doctors/**")
                        .hasRole("ADMIN")

                        .requestMatchers(HttpMethod.GET, "/api/doctors/**")
                        .hasAnyRole(
                                "ADMIN",
                                "RECEPTIONIST",
                                "DOCTOR",
                                "NURSE"
                        )

                        // ==================================
                        // Appointment APIs
                        // ==================================

                        .requestMatchers(HttpMethod.POST, "/api/appointments/**")
                        .hasAnyRole("ADMIN", "RECEPTIONIST")

                        .requestMatchers(HttpMethod.PUT, "/api/appointments/**")
                        .hasAnyRole("ADMIN", "RECEPTIONIST")

                        .requestMatchers(HttpMethod.DELETE, "/api/appointments/**")
                        .hasAnyRole("ADMIN", "RECEPTIONIST")

                        .requestMatchers(HttpMethod.GET, "/api/appointments/**")
                        .hasAnyRole(
                                "ADMIN",
                                "RECEPTIONIST",
                                "DOCTOR",
                                "NURSE",
                                "PATIENT"
                        )

                        // ==================================
                        // Medicine APIs
                        // ==================================

                        .requestMatchers(HttpMethod.POST, "/api/medicines/**")
                        .hasAnyRole("ADMIN", "PHARMACIST")

                        .requestMatchers(HttpMethod.PUT, "/api/medicines/**")
                        .hasAnyRole("ADMIN", "PHARMACIST")

                        .requestMatchers(HttpMethod.DELETE, "/api/medicines/**")
                        .hasRole("ADMIN")

                        .requestMatchers(HttpMethod.GET, "/api/medicines/**")
                        .hasAnyRole(
                                "ADMIN",
                                "PHARMACIST",
                                "DOCTOR"
                        )

                        // ==================================
                        // Prescription APIs
                        // ==================================

                        .requestMatchers(HttpMethod.POST, "/api/prescriptions/**")
                        .hasAnyRole("ADMIN", "DOCTOR")

                        .requestMatchers(HttpMethod.PUT, "/api/prescriptions/**")
                        .hasAnyRole("ADMIN", "DOCTOR")

                        .requestMatchers(HttpMethod.DELETE, "/api/prescriptions/**")
                        .hasAnyRole("ADMIN", "DOCTOR")

                        .requestMatchers(HttpMethod.GET, "/api/prescriptions/**")
                        .hasAnyRole(
                                "ADMIN",
                                "DOCTOR",
                                "PHARMACIST",
                                "PATIENT"
                        )

                        // ==================================
                        // Billing APIs
                        // ==================================

                        .requestMatchers(HttpMethod.POST, "/api/bills/**")
                        .hasAnyRole(
                                "ADMIN",
                                "RECEPTIONIST",
                                "PHARMACIST"
                        )

                        .requestMatchers(HttpMethod.PUT, "/api/bills/**")
                        .hasAnyRole(
                                "ADMIN",
                                "RECEPTIONIST",
                                "PHARMACIST"
                        )

                        .requestMatchers(HttpMethod.DELETE, "/api/bills/**")
                        .hasRole("ADMIN")

                        .requestMatchers(HttpMethod.GET, "/api/bills/**")
                        .hasAnyRole(
                                "ADMIN",
                                "RECEPTIONIST",
                                "PHARMACIST"
                        )

                        // ==================================
                        // Receptionist APIs
                        // ==================================

                        .requestMatchers(HttpMethod.POST, "/api/receptionists/**")
                        .hasRole("ADMIN")

                        .requestMatchers(HttpMethod.PUT, "/api/receptionists/**")
                        .hasRole("ADMIN")

                        .requestMatchers(HttpMethod.DELETE, "/api/receptionists/**")
                        .hasRole("ADMIN")

                        .requestMatchers(HttpMethod.GET, "/api/receptionists/**")
                        .hasAnyRole("ADMIN", "RECEPTIONIST")

                        // ==================================
                        // Nurse APIs
                        // ==================================

                        .requestMatchers(HttpMethod.POST, "/api/nurses/**")
                        .hasRole("ADMIN")

                        .requestMatchers(HttpMethod.PUT, "/api/nurses/**")
                        .hasRole("ADMIN")

                        .requestMatchers(HttpMethod.DELETE, "/api/nurses/**")
                        .hasRole("ADMIN")

                        .requestMatchers(HttpMethod.GET, "/api/nurses/**")
                        .hasAnyRole("ADMIN", "NURSE")

                        // ==================================
                        // Pharmacist APIs
                        // ==================================

                        .requestMatchers(HttpMethod.POST, "/api/pharmacists/**")
                        .hasRole("ADMIN")

                        .requestMatchers(HttpMethod.PUT, "/api/pharmacists/**")
                        .hasRole("ADMIN")

                        .requestMatchers(HttpMethod.DELETE, "/api/pharmacists/**")
                        .hasRole("ADMIN")

                        .requestMatchers(HttpMethod.GET, "/api/pharmacists/**")
                        .hasAnyRole("ADMIN", "PHARMACIST")

                        // ==================================
                        // Admin APIs
                        // ==================================

                        .requestMatchers("/api/admin/**")
                        .hasRole("ADMIN")

                        // ==================================
                        // Remaining APIs
                        // ==================================

                        .anyRequest()
                        .authenticated()
                );
        http.addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuration)
            throws Exception {

        return configuration.getAuthenticationManager();
    }
    
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(List.of("http://localhost:5173"));

        configuration.setAllowedMethods(List.of(
                "GET",
                "POST",
                "PUT",
                "DELETE",
                "OPTIONS"));

        configuration.setAllowedHeaders(List.of("*"));

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }
    
}