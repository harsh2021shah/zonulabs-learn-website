import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { projects, tools } from '../../content';
import { CommunityLink } from '../shared/community-link';
import { CtaBanner } from '../shared/cta-banner';
import { Faq } from '../shared/faq';
import { Icon } from '../shared/icon';
import { HeroBoard } from './hero-board';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommunityLink, CtaBanner, Faq, Icon, HeroBoard],
  templateUrl: './home.html',
})
export class Home {
  protected readonly projects = projects;
  protected readonly tools = tools;
  protected readonly facts = [
    { text: 'Learn from products we are really building', color: '#00DBE4' },
    { text: 'Work on your own idea as you go', color: '#FFD542' },
    { text: 'Ask questions when you get stuck', color: '#EF62E9' },
  ];
}
