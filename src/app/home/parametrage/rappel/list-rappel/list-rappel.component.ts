import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import { AddRappelComponent } from '../add-rappel/add-rappel.component';
import { EditRappelComponent } from '../edit-rappel/edit-rappel.component';
import { CalendarOptions } from '@fullcalendar/core';
import moment from 'moment';
import dayGridPlugin from '@fullcalendar/daygrid';
import frLocale from '@fullcalendar/core/locales/fr';
import multiMonthPlugin from '@fullcalendar/multimonth'
import interactionPlugin from '@fullcalendar/interaction';
import { DetailRappelComponent } from '../detail-rappel/detail-rappel.component';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CronService } from '../../../../service/cron/cron.service';
import { NotificationService } from '../../../../service/notification/notification.service';

@Component({
  selector: 'app-list-rappel',
  standalone: true,
  imports: [FullCalendarModule],
  templateUrl: './list-rappel.component.html',
  styleUrl: './list-rappel.component.scss'
})
export class ListRappelComponent {
  loading_get_rappel = false
  les_rappels: any[] = []
  list: any[] = []
  filter: any = {
    text: "",
  }
  p: number = 1;
  events: any[] = [];

  // calendarOptions!: CalendarOptions
  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin, multiMonthPlugin, interactionPlugin],
    initialView: "multiMonthFourMonth",//"multiMonthYear",//'dayGridMonth',
    views: {
      multiMonthFourMonth: {
        type: 'dayGridMonth',
        duration: { months: 1 }
      },
    },
    locales: [frLocale],
    weekends: true,
    selectable: true,
    eventContent: this.eventContent.bind(this),
    dateClick: (arg: any) => this.onDateClick(arg),
    eventClick: (arg: any) => this.onEventClick(arg),
    dayCellDidMount: this.colorizeDay.bind(this),
    locale: 'fr',
    headerToolbar: {
      left: 'prev,next',
      center: 'title',
      // right: 'dayGridMonth,dayGridYear',
    }
  };
  loading_get_matiere_premiere: boolean = false;
  les_matieres_premieres: any[] = [];

  currentBle: any = [];
  id_matiere_premiere: any = "";

  calendarApi: any;
  dayOf: any[] = [];
  constructor(public cron: CronService, private modalService: NgbModal, public api: ApiService,private not:NotificationService) { }
  ngOnInit(): void {
    this.get_rappel()
  }
  get_rappel() {
    this.loading_get_rappel = true;
    this.cron.taf_post("", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.les_rappels = reponse.data
        this.list = this.les_rappels.reduce((res: any[], one: any) => {
          let actu = Object.assign(one, {})
          let rappel_existe_index = res.findIndex((o: any) => moment(o.date_rappel).isSame(actu.date_rappel, "D"))
          if (rappel_existe_index != -1) {
            res[rappel_existe_index].les_details.push(actu)
          } else {
            res.push({ ...actu, les_details: [actu] })
          }
          return res
        }, [])
        console.log("list = ", this.list)
        this.build_all_events();
        console.log("Opération effectuée avec succés sur la table rappel. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table rappel a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
      this.loading_get_rappel = false;
    }, (error: any) => {
      this.loading_get_rappel = false;
    })
  }
  openModal_edit_rappel(one_rappel: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditRappelComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.rappel_to_edit = one_rappel;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_rappel()
      } else {

      }
    })
  }
  build_all_events() {
    let les_rappels = this.list.map((one_rappel: any) => {
      return {
        id: one_rappel.id_rappel,
        data: one_rappel,
        title: one_rappel.les_details.map((o: any) => o.titre + " " + moment(o.date_rappel).format('HH:mm')).join(", "),
        start: moment(one_rappel.date_rappel).format('YYYY-MM-DD'),
        extendedProps: {
          id: one_rappel.id_rappel,
        },
        backgroundColor: "#f5f5f9",
        display: 'background',
        textColor: "black",
      }
    })
    let les_autres: any[] = []
    this.events = [...les_rappels, ...les_autres]

    console.log("events = ", this.events);

  }

  eventContent(info: any) {
    const eventEl = document.createElement('div');
    eventEl.innerHTML = info.event.title;
    return { domNodes: [eventEl] };
  }

  onEventClick(event: any) {
    let data = event.event._def.extendedProps.data
    console.log("data = ", data);
    this.openModal_detail(data)
  }
  openModal_detail(data: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(DetailRappelComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.data = data
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {

      } else {

      }
    })
  }
  onDateClick(event: any) {
    console.log("event = ", event)
    if (moment().isAfter(event.date,"D")) {
      this.api.Swal_error("Veuillez choisir une date à venir")
    } else {
      this.openModal_add_rappel(event)
    }
  }
  openModal_add_rappel(event?: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    let data: any = this.list.find((o: any) => moment(o.date_rappel).isSame(event?.date, "D"))
    console.log("data = ", data);

    const modalRef = this.modalService.open(AddRappelComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.event = event
    modalRef.componentInstance.data = data?.les_details||[]
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_rappel()
      } else {

      }
    })
  }
  // Fonction pour changer l'arrière-plan d'un jour spécifique
  colorizeDay(info: any) {
    // info.el.style.backgroundColor = 'yellow';
  }
  tester(){
    this.not.showNotification("Rappel", "Rappel ...")
  }
}
