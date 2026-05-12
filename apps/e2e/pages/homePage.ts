import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly controlPanel: Locator;
    readonly mapaRoot: Locator;
    readonly controlApiFeedback: Locator;
    readonly usernameDisplay: Locator;
    readonly logoutButton: Locator;
    readonly fleetManagementText: Locator;
    readonly adminSection: Locator;

    readonly usersButton: Locator;
    readonly modalUsersFeedback: Locator;
    readonly modalUsersInputNombre: Locator;
    readonly modalUsersInputEmail: Locator;
    readonly modalUsersSelectRol: Locator;
    readonly modalUsersSubmit: Locator;
    readonly modalUsersClose: Locator;
    readonly cancelDeleteUserButton: Locator;
    readonly confirmDeleteUserButton: Locator;
    readonly confirmDeleteUserText: Locator;


    readonly trenesButton: Locator;
    readonly modalTrenesFeedback: Locator;
    readonly trainName: Locator;
    readonly trainSpeed: Locator;
    readonly trainInitialStation: Locator
    readonly trainSubmit: Locator;
    readonly trainStatusSelect: Locator;
    readonly trainCancelEditButton: Locator;
    readonly trainCancelDeleteButton: Locator;
    readonly trainConfirmDeleteButton: Locator;
    readonly modalTrainClose: Locator;

    readonly rutasButton: Locator;
    readonly modalRutasFeedback: Locator;
    readonly rutasInputNombre: Locator;
    readonly rutasSelectEstacionAgregar: Locator
    readonly rutasBtnAgregarEstacion: Locator;
    readonly rutasSubmit: Locator;
    readonly rutasClose: Locator;
    readonly rutasEstacionesAtLeastTwoWarningText: Locator;
    readonly rutasEstacionesAlreadyWarningText: Locator;
    readonly rutasAlreadyExistWarningText: Locator;
    readonly modalRutasConfirmDelete: Locator;
    readonly modalRutasCancelDelete: Locator;


    readonly estacionesButton: Locator;
    readonly modalEstacionesFeedback: Locator;
    readonly estacionesInputNombre: Locator;
    readonly estacionesInputLat: Locator;
    readonly estacionesInputLon: Locator;
    readonly estacionesCheckboxAccesible: Locator;
    readonly estacionesSubmit: Locator;
    readonly estacionesClose: Locator;

    readonly eventosButton: Locator;
    readonly modalEventosFeedback: Locator;
    readonly eventosInputTipo: Locator;
    readonly eventosTextareaDescripcion: Locator;
    readonly eventosInputFechaInicio: Locator;
    readonly eventosInputFechaFin: Locator;
    readonly eventosInputSeveridad: Locator;
    readonly eventosInputFactorRetraso: Locator;
    readonly eventosSelectTramo: Locator;
    readonly eventosCheckboxBloqueaNuevo: Locator;
    readonly eventosBtnAgregarTramo: Locator;
    readonly eventosSubmit: Locator;
    readonly eventosSegmentWarningAlreadyExist: Locator;
    readonly eventosConfirmDeleteCancel: Locator
    readonly eventosConfirmDeleteEliminar: Locator;

    readonly dispatchButton: Locator;
    readonly modalDespachar: Locator;
    readonly modalDespacharLoading: Locator;
    readonly dispatchOne: Locator;
    readonly dispatchMultiple: Locator;
    readonly dispatchSelectTren: Locator;
    readonly dispatchSelectRuta: Locator;
    readonly dispatchNormalMode: Locator;
    readonly dispatchInverseMode: Locator;
    readonly dispatchTowardDestination: Locator;
    readonly dispatchSubmitOne: Locator;
    readonly dispatchCancelOne: Locator;
    readonly dispatchSelectRutaMultiple: Locator;
    readonly dispatchSelectDestinationMultiple: Locator;
    readonly dispatchCancelMultiple: Locator;
    readonly dispatchSubmitMultiple: Locator;
    readonly dispatchClose: Locator;

    readonly pauseSimulationButton: Locator;
    readonly pauseSimulationText: Locator;
    readonly resumeSimulationButton: Locator;
    readonly resumeSimulationText: Locator;




    constructor(page: Page) {
        this.page = page;
        this.controlPanel = page.getByTestId('control-panel');
        this.mapaRoot = page.getByTestId('mapa-root');
        this.controlApiFeedback = page.getByTestId('control-api-feedback');
        this.usernameDisplay = page.getByTestId('control-user-summary');
        this.logoutButton = page.getByTestId('control-logout');
        this.fleetManagementText = page.getByRole('heading', { name: 'Gestión de Flota (Admin)' });
        this.adminSection = page.getByTestId('control-admin-section');

        this.usersButton = page.getByTestId('control-open-users');
        this.modalUsersFeedback = page.getByTestId('modal-users-feedback');
        this.modalUsersInputNombre = page.getByTestId('modal-users-input-nombre');
        this.modalUsersInputEmail = page.getByTestId('modal-users-input-email');
        this.modalUsersSelectRol = page.getByTestId('modal-users-select-rol');
        this.modalUsersSubmit = page.getByTestId('modal-users-submit');
        this.modalUsersClose = page.getByTestId('modal-users-close');
        this.cancelDeleteUserButton = page.getByRole('button', { name: 'Cancelar' });
        this.confirmDeleteUserButton = page.getByTestId('modal-users-confirm-delete').getByRole('button', { name: 'Desactivar' });
        this.confirmDeleteUserText = page.getByText('Usuario desactivado');
        

        this.trenesButton = page.getByTestId('control-open-trenes');
        this.modalTrenesFeedback = page.getByTestId('modal-trenes-feedback');
        this.trainName = page.getByTestId('modal-trenes-input-nombre');
        this.trainSpeed = page.getByTestId('modal-trenes-input-velocidad');
        this.trainInitialStation = page.getByTestId('modal-trenes-select-estacion-inicial');
        this.trainSubmit = page.getByTestId('modal-trenes-submit'); //tambien para confirmar edit
        this.trainStatusSelect = page.getByTestId('modal-trenes-select-estado');
        this.trainCancelEditButton = page.getByTestId('modal-trenes-cancel-edit');
        this.trainCancelDeleteButton = page.getByTestId('modal-trenes-confirm-delete').getByRole('button', { name: 'Cancelar' });
        this.trainConfirmDeleteButton = page.getByTestId('modal-trenes-confirm-delete').getByRole('button', { name: 'Eliminar' });
        this.modalTrainClose = page.getByTestId('modal-trenes-close');


        this.rutasButton = page.getByTestId('control-open-rutas');
        this.modalRutasFeedback = page.getByTestId('modal-rutas-feedback');
        this.rutasInputNombre = page.getByTestId('modal-rutas-input-nombre');
        this.rutasSelectEstacionAgregar = page.getByTestId('modal-rutas-select-estacion-agregar');
        this.rutasBtnAgregarEstacion = page.getByTestId('modal-rutas-btn-agregar-estacion');
        this.rutasSubmit = page.getByTestId('modal-rutas-submit');
        this.rutasClose = page.getByTestId('modal-rutas-close');
        this.rutasEstacionesAtLeastTwoWarningText = page.getByText('Si armás el recorrido,');
        this.rutasEstacionesAlreadyWarningText = page.getByText('Esa estación ya está en la');
        this.rutasAlreadyExistWarningText = page.getByText('Ya existe una ruta con ese');
        this.modalRutasConfirmDelete = page.getByTestId('modal-rutas-confirm-delete').getByRole('button', { name: 'Eliminar' })
        this.modalRutasCancelDelete = page.getByRole('button', { name: 'Cancelar' })


        this.estacionesButton = page.getByTestId('control-open-estaciones');
        this.modalEstacionesFeedback = page.getByTestId('modal-estaciones-feedback');
        this.estacionesInputNombre = page.getByTestId('modal-estaciones-input-nombre');
        this.estacionesInputLat = page.getByTestId('modal-estaciones-input-lat');
        this.estacionesInputLon = page.getByTestId('modal-estaciones-input-lon');
        this.estacionesCheckboxAccesible = page.getByTestId('modal-estaciones-checkbox-accesible');
        this.estacionesSubmit = page.getByTestId('modal-estaciones-submit');
        this.estacionesClose = page.getByTestId('modal-estaciones-close');


        this.eventosButton = page.getByTestId('control-open-eventos');
        this.modalEventosFeedback = page.getByTestId('modal-eventos-feedback');
        this.eventosInputTipo = page.getByTestId('modal-eventos-input-tipo');
        this.eventosTextareaDescripcion = page.getByTestId('modal-eventos-textarea-descripcion');
        this.eventosInputFechaInicio = page.getByTestId('modal-eventos-input-fechainicio'); //dd/mm/yyyy hh:mm
        this.eventosInputFechaFin = page.getByTestId('modal-eventos-input-fechafin');
        this.eventosInputSeveridad = page.getByTestId('modal-eventos-input-severidad'); //1-255
        this.eventosInputFactorRetraso = page.getByTestId('modal-eventos-input-factor-retraso'); //vacio sin factor
        this.eventosSelectTramo = page.getByTestId('modal-eventos-select-tramo'); //tramo afectado
        this.eventosCheckboxBloqueaNuevo = page.getByTestId('modal-eventos-checkbox-bloquea-nuevo');
        this.eventosBtnAgregarTramo = page.getByTestId('modal-eventos-btn-agregar-tramo');
        this.eventosSubmit = page.getByTestId('modal-eventos-submit');
        this.eventosSegmentWarningAlreadyExist = page.getByText('Ese tramo ya está en la lista.');
        this.eventosConfirmDeleteCancel = page.getByTestId('modal-eventos-confirm-delete').getByRole('button', { name: 'Cancelar' });
        this.eventosConfirmDeleteEliminar = page.getByTestId('modal-eventos-confirm-delete').getByRole('button', { name: 'Eliminar' });


        this.dispatchButton = page.getByTestId('control-despachar');
        this.modalDespachar = page.getByTestId('modal-despachar');
        this.modalDespacharLoading = page.getByTestId('modal-despachar-loading');
        this.dispatchOne = page.getByTestId('modal-despachar-tab-uno');
        this.dispatchMultiple = page.getByTestId('modal-despachar-tab-varios');
        this.dispatchSelectTren = page.getByTestId('modal-despachar-select-tren');
        this.dispatchSelectRuta = page.getByTestId('modal-despachar-select-ruta');
        this.dispatchNormalMode = page.getByTestId('modal-despachar-modo-normal'); //checkbox 1
        this.dispatchInverseMode = page.getByTestId('modal-despachar-modo-inverso'); //checkbox 2
        this.dispatchTowardDestination = page.getByTestId('modal-despachar-modo-hacia-destino'); //checkbox 3
        this.dispatchSubmitOne = page.getByTestId('modal-despachar-submit-uno');
        this.dispatchCancelOne = page.getByTestId('modal-despachar-cancel-uno');
        this.dispatchSelectRutaMultiple = page.getByTestId('modal-despachar-select-ruta-varios'); //ruta comun opcional
        this.dispatchSelectDestinationMultiple = page.getByTestId('modal-despachar-select-destino-varios');
        this.dispatchCancelMultiple = page.getByTestId('modal-despachar-cancel-varios');
        this.dispatchSubmitMultiple = page.getByTestId('modal-despachar-submit-varios');
        this.dispatchClose = page.getByTestId('modal-despachar-close');

        
        this.pauseSimulationButton = page.getByTestId('control-pausar-simulacion');
        this.pauseSimulationText = page.getByText('Simulación pausada globalmente');
        this.resumeSimulationButton = page.getByTestId('control-reanudar-simulacion');
        this.resumeSimulationText = page.getByText('Simulación reanudada');

    }

    editUserButton(id: string | number): Locator {
        return this.page.getByTestId(`modal-users-btn-edit-${id}`);
    }
    deleteUserButton(id: string | number): Locator {
        return this.page.getByTestId(`modal-users-btn-delete-${id}`);
    }

    trainEditButton(id: string | number): Locator {
        return this.page.getByTestId(`modal-trenes-btn-edit-${id}`);
    }
    trainDeleteButton(id: string | number): Locator {
        return this.page.getByTestId(`modal-trenes-btn-delete-${id}`);
    }

    modalRutasBtnQuitarEstacion(id: string | number): Locator {
        return this.page.getByTestId(`modal-rutas-btn-quitar-${id}`);
    }
    modalRutasBtnBajarEstacion(id: string | number): Locator {
        return this.page.getByTestId(`modal-rutas-btn-bajar-${id}`);
    }
    modalRutasBtnSubirEstacion(id: string | number): Locator {
        return this.page.getByTestId(`modal-rutas-btn-subir-${id}`);
    }

    modalEstacionesBtnEdit(id: string | number): Locator {
        return this.page.getByTestId(`modal-estaciones-btn-edit-${id}`);
    }
    modalEstacionesBtnDelete(id: string | number): Locator {
        return this.page.getByTestId(`modal-estaciones-btn-delete-${id}`);
    }

    modalEventosBtnEdit(id: string | number): Locator {
        return this.page.getByTestId(`modal-eventos-checkbox-bloquea-tramo-${id}`);
    }
    modalEventosBtnDelete(id: string | number): Locator {
        return this.page.getByTestId(`modal-eventos-btn-quitar-tramo-${id}`);
    }


    modalDispatchCheckboxTren(id: string | number): Locator {
        return this.page.getByTestId(`modal-despachar-checkbox-tren-${id}`);
    }


    async logout() {
        await this.logoutButton.click();
    }
}