package com.floralix.floralix_v2.repository;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.floralix.floralix_v2.domain.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    Optional<Usuario> findByUsername(String username);
}