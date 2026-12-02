package com.floralix.floralix_v2.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.floralix.floralix_v2.domain.DetallePedido;
import com.floralix.floralix_v2.domain.Pedido;
import com.floralix.floralix_v2.domain.Producto;
import com.floralix.floralix_v2.domain.Usuario;
import com.floralix.floralix_v2.dto.PedidoRequest;
import com.floralix.floralix_v2.repository.PedidoRepository;
import com.floralix.floralix_v2.repository.ProductoRepository;
import com.floralix.floralix_v2.repository.UsuarioRepository;

@Service
public class PedidoService {
    private final PedidoRepository pedidoRepo;
    private final ProductoRepository productoRepo;
    private final UsuarioRepository usuarioRepo;

    public PedidoService(PedidoRepository pedidoRepo, ProductoRepository productoRepo, UsuarioRepository usuarioRepo) {
        this.pedidoRepo = pedidoRepo;
        this.productoRepo = productoRepo;
        this.usuarioRepo = usuarioRepo;
    }

    @Transactional
    public Pedido crearPedido(String username, PedidoRequest request) {
        Usuario usuario = usuarioRepo.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Pedido pedido = new Pedido();
        pedido.setUsuario(usuario);
        pedido.setFecha(LocalDateTime.now());
        pedido.setEstado("PENDIENTE");

        List<DetallePedido> detalles = new ArrayList<>();
        BigDecimal total = BigDecimal.ZERO;

        for (PedidoRequest.ItemCarrito item : request.getItems()) {
            Producto producto = productoRepo.findById(item.getProductoId())
                    .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

            if (producto.getStock() < item.getCantidad()) {
                throw new RuntimeException("No hay suficiente stock de: " + producto.getNombre());
            }

            // Descontar stock
            producto.setStock(producto.getStock() - item.getCantidad());
            productoRepo.save(producto);

            BigDecimal subtotal = producto.getPrecio().multiply(new BigDecimal(item.getCantidad()));
            total = total.add(subtotal);

            DetallePedido detalle = new DetallePedido();
            detalle.setPedido(pedido);
            detalle.setProducto(producto);
            detalle.setCantidad(item.getCantidad());
            detalle.setSubtotal(subtotal);
            detalles.add(detalle);
        }

        pedido.setDetalles(detalles);
        pedido.setTotal(total);
        return pedidoRepo.save(pedido);
    }
}