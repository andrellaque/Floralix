package com.floralix.floralix_v2.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.floralix.floralix_v2.domain.Producto;
import com.floralix.floralix_v2.repository.ProductoRepository;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    private final ProductoRepository productoRepo;

    public ProductoController(ProductoRepository productoRepo) {
        this.productoRepo = productoRepo;
    }

    // RUTA PARA LISTAR (GET)
    @GetMapping
    public List<Producto> listar() {
        System.out.println("¡Petición recibida en el controlador de productos!");
        return productoRepo.findAll();
    }

    // RUTA PARA CREAR (POST)
    @PostMapping
    public ResponseEntity<Producto> crear(@Valid @RequestBody Producto producto) {
        System.out.println("Guardando nuevo producto: " + producto.getNombre());
        Producto guardado = productoRepo.save(producto);
        return ResponseEntity.ok(guardado);
    }

    // RUTA PARA ACTUALIZAR (PUT)
    @PutMapping("/{id}")
    public ResponseEntity<Producto> actualizar(@PathVariable Long id, @Valid @RequestBody Producto productoDetalles) {
        return productoRepo.findById(id)
                .map(producto -> {
                    producto.setNombre(productoDetalles.getNombre());
                    producto.setDescripcion(productoDetalles.getDescripcion());
                    producto.setPrecio(productoDetalles.getPrecio());
                    producto.setStock(productoDetalles.getStock());
                    producto.setCategoria(productoDetalles.getCategoria());
                    return ResponseEntity.ok(productoRepo.save(producto));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // RUTA PARA ELIMINAR (DELETE)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (productoRepo.existsById(id)) {
            productoRepo.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}