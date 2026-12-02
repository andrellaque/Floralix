package com.floralix.floralix_v2.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.floralix.floralix_v2.domain.Producto;

public interface ProductoRepository extends JpaRepository<Producto, Long> {}