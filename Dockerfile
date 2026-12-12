FROM rust:1.100-bookworm AS build
WORKDIR /source
COPY Cargo.toml Cargo.lock ./
COPY src ./src
RUN cargo build --locked --release

FROM debian:bookworm-slim
WORKDIR /app
COPY --from=build /source/target/release/pci-workspace /usr/local/bin/pci-workspace
COPY web ./web
RUN mkdir /app/data && chown 65532:65532 /app/data
USER 65532:65532
ENV PCI_BIND=0.0.0.0:4317 PCI_DATA_DIR=/app/data
EXPOSE 4317
CMD ["pci-workspace"]
