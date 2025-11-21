
        const comercios = [
            { id: 1, nombre: "Restaurante El Sabor", categoria: "Restaurante", ciudad: "Barranquilla", telefono: "3001234567", email: "elsabor@mail.com", estado: "activo", comision: 15 },
            { id: 2, nombre: "Tienda La Economía", categoria: "Tienda", ciudad: "Barranquilla", telefono: "3009876543", email: "economia@mail.com", estado: "activo", comision: 12 },
            { id: 3, nombre: "Farmacia SanaSana", categoria: "Farmacia", ciudad: "Cartagena", telefono: "3002345678", email: "sanasana@mail.com", estado: "activo", comision: 10 },
            { id: 4, nombre: "Supermercado MegaMart", categoria: "Supermercado", ciudad: "Santa Marta", telefono: "3008765432", email: "megamart@mail.com", estado: "inactivo", comision: 8 },
            { id: 5, nombre: "Pizza Express", categoria: "Restaurante", ciudad: "Barranquilla", telefono: "3003456789", email: "pizzaexpress@mail.com", estado: "activo", comision: 18 },
            { id: 6, nombre: "Burger House", categoria: "Restaurante", ciudad: "Cartagena", telefono: "3007654321", email: "burgerhouse@mail.com", estado: "activo", comision: 16 },
            { id: 7, nombre: "Cafetería Aroma", categoria: "Restaurante", ciudad: "Barranquilla", telefono: "3004567890", email: "aroma@mail.com", estado: "activo", comision: 14 },
            { id: 8, nombre: "Licores Don Pedro", categoria: "Tienda", ciudad: "Santa Marta", telefono: "3006543210", email: "donpedro@mail.com", estado: "inactivo", comision: 11 }
        ];

        // Cargar comercios en la tabla
        function cargarComercios() {
            const tbody = document.getElementById('comerciosTableBody');
            tbody.innerHTML = '';
            
            comercios.forEach(comercio => {
                const estadoBadge = comercio.estado === 'activo' 
                    ? '<span class="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full badge-active">Activo</span>'
                    : '<span class="px-3 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded-full">Inactivo</span>';
                
                const row = `
                    <tr class="hover:bg-gray-50">
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="flex items-center">
                                <div class="flex-shrink-0 h-10 w-10">
                                    <div class="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
                                        <i class="fas fa-store text-orange-500"></i>
                                    </div>
                                </div>
                                <div class="ml-4">
                                    <div class="text-sm font-medium text-gray-900">${comercio.nombre}</div>
                                    <div class="text-sm text-gray-500">${comercio.email}</div>
                                </div>
                            </div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <span class="text-sm text-gray-900">${comercio.categoria}</span>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <span class="text-sm text-gray-900">${comercio.ciudad}</span>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <span class="text-sm text-gray-900">${comercio.telefono}</span>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            ${estadoBadge}
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <span class="text-sm font-medium text-gray-900">${comercio.comision}%</span>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button onclick="verDetalle(${comercio.id})" class="text-blue-600 hover:text-blue-900 mr-3" title="Ver Detalle">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button onclick="editarComercio(${comercio.id})" class="text-green-600 hover:text-green-900 mr-3" title="Editar">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button onclick="eliminarComercio(${comercio.id})" class="text-red-600 hover:text-red-900" title="Eliminar">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `;
                tbody.innerHTML += row;
            });
        }

        // Abrir modal crear
        function abrirModalCrear() {
            document.getElementById('modalTitle').textContent = 'Nuevo Comercio';
            document.getElementById('formComercio').reset();
            document.getElementById('modalComercio').classList.remove('hidden');
        }

        // Cerrar modal
        function cerrarModal() {
            document.getElementById('modalComercio').classList.add('hidden');
        }

        // Editar comercio
        function editarComercio(id) {
            const comercio = comercios.find(c => c.id === id);
            if (comercio) {
                document.getElementById('modalTitle').textContent = 'Editar Comercio';
                document.getElementById('nombreComercio').value = comercio.nombre;
                document.getElementById('categoria').value = comercio.categoria.toLowerCase();
                document.getElementById('ciudad').value = comercio.ciudad.toLowerCase();
                document.getElementById('telefono').value = comercio.telefono;
                document.getElementById('email').value = comercio.email;
                document.getElementById('comision').value = comercio.comision;
                document.getElementById('estado').value = comercio.estado;
                document.getElementById('modalComercio').classList.remove('hidden');
            }
        }

        // Ver detalle
        function verDetalle(id) {
            const comercio = comercios.find(c => c.id === id);
            alert(`Detalle del comercio:\n\nNombre: ${comercio.nombre}\nCategoría: ${comercio.categoria}\nCiudad: ${comercio.ciudad}`);
        }

        // Eliminar comercio
        function eliminarComercio(id) {
            if (confirm('¿Estás seguro de eliminar este comercio?')) {
                alert('Comercio eliminado correctamente');
                // Aquí iría la lógica para eliminar
            }
        }

        // Guardar comercio
        document.getElementById('formComercio').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Comercio guardado correctamente');
            cerrarModal();
            // Aquí iría la lógica para guardar
        });

        // Buscar en tiempo real
        document.getElementById('searchInput').addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            // Lógica de búsqueda
            console.log('Buscando:', searchTerm);
        });

        // Filtro por estado
        document.getElementById('estadoFilter').addEventListener('change', function(e) {
            const estado = e.target.value;
            console.log('Filtrando por estado:', estado);
        });

        // Cargar comercios al iniciar
        cargarComercios();
  
