package com.floralix.floralix_v2.config;

import java.math.BigDecimal;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.floralix.floralix_v2.domain.Producto;
import com.floralix.floralix_v2.domain.Rol;
import com.floralix.floralix_v2.domain.Usuario;
import com.floralix.floralix_v2.repository.ProductoRepository;
import com.floralix.floralix_v2.repository.UsuarioRepository;

@Configuration
public class DataLoader {
    @Bean
    public CommandLineRunner initData(UsuarioRepository uRepo, ProductoRepository pRepo, PasswordEncoder encoder) {
        return args -> {
            // 1. Crear el Admin
            if (uRepo.findByUsername("admin").isEmpty()) {
                uRepo.save(new Usuario("admin", encoder.encode("admin123"), Rol.ADMIN));
                System.out.println("✅ Admin creado: admin / admin123");
            }

                        // Crear un cliente de prueba
            if (uRepo.findByUsername("cliente").isEmpty()) {
                uRepo.save(new Usuario("cliente", encoder.encode("cliente123"), Rol.CLIENTE));
                System.out.println("✅ Cliente creado: cliente / cliente123");
            }
            
            // 2. Crear 8 productos con imágenes
            if (pRepo.count() == 0) {
                
                Producto p1 = new Producto("Ramo de Rosas Rojas", "12 rosas rojas premium con envoltura elegante.", new BigDecimal("50.00"), 15, "Rosas");
                p1.setImagenUrl("https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=500&auto=format&fit=crop");
                pRepo.save(p1);

                Producto p2 = new Producto("Caja de Tulipanes", "Arreglo de 10 tulipanes frescos en caja de regalo.", new BigDecimal("65.00"), 20, "Tulipanes");
                p2.setImagenUrl("https://images.unsplash.com/photo-1563241527-3004b7be0ffd?q=80&w=500&auto=format&fit=crop");
                pRepo.save(p2);

                Producto p3 = new Producto("Girasoles Radianes", "Ramo de 6 girasoles que alegrarán cualquier día.", new BigDecimal("40.00"), 10, "Arreglos");
                p3.setImagenUrl("https://images.unsplash.com/photo-1597848212624-a19eb35e2651?q=80&w=500&auto=format&fit=crop");
                pRepo.save(p3);

                Producto p4 = new Producto("Ramo Primaveral", "Hermosa mezcla de flores de estación en tonos pastel.", new BigDecimal("85.00"), 8, "Arreglos");
                p4.setImagenUrl("https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=500&auto=format&fit=crop");
                pRepo.save(p4);

                Producto p5 = new Producto("Ramo de Peonías", "Exclusivo ramo de peonías rosadas, elegancia pura.", new BigDecimal("120.00"), 5, "Rosas");
                p5.setImagenUrl("https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=80&w=500&auto=format&fit=crop");
                pRepo.save(p5);

                Producto p6 = new Producto("Orquídea Blanca", "Elegante orquídea Phalaenopsis en maceta de cerámica.", new BigDecimal("95.00"), 12, "Arreglos");
                p6.setImagenUrl("https://images.unsplash.com/photo-1524594152303-9fd13543c9a6?q=80&w=500&auto=format&fit=crop"); // <-- NUEVA
                pRepo.save(p6);

                Producto p7 = new Producto("Caja de Rosas y Chocolates", "Combinación perfecta: 12 rosas y chocolates Ferrero.", new BigDecimal("155.50"), 7, "Rosas");
                p7.setImagenUrl("https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=500&auto=format&fit=crop");
                pRepo.save(p7);

                Producto p8 = new Producto("Tulipanes Amarillos", "Ramo de 15 tulipanes amarillos que transmiten energía.", new BigDecimal("75.00"), 18, "Tulipanes");
                p8.setImagenUrl("https://images.unsplash.com/photo-1520763185298-1b434c919102?q=80&w=500&auto=format&fit=crop"); // <-- NUEVA
                pRepo.save(p8);

                System.out.println("✅ ¡8 Productos de prueba cargados con éxito!");
            }
        };
    }
}