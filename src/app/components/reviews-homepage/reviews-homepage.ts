import { Component } from '@angular/core';

@Component({
  selector: 'app-reviews-homepage',
  imports: [],
  templateUrl: './reviews-homepage.html',
  styleUrl: './reviews-homepage.css',
})
export class ReviewsHomepage {
  reviews = [
    {
      avatar:
        '/review2.jpg',
      avatarAlt: 'Austin Wong',
      name: 'Austin Wong',
      role: 'Head Video Producer, The Ocean Race',
      stars: 5,
      text: 'Sergi is a talented, creative and hard-working motion designer who played a key role in delivering The Ocean Race 2022–23. He produced top-tier graphics, social edits and live-event content that impressed teams, sponsors and partners alike. Sergi’s also a true ocean advocate, making him the perfect fit for purpose-driven storytelling.',
    },
    {
      avatar: '/review1.jpg',
      avatarAlt: 'Elizabeth Torres',
      name: 'Elizabeth Torres',
      role: 'Head of Audiovisual Contents, SGAE',
      stars: 5,
      text: 'Sergi is an excellent scientist and an incredibly dedicated professional. He’s also a skilled communicator and very talented with technology and audiovisual tools — a rare combination that makes him stand out. It was truly a pleasure to work with him during the Oceania expedition.',
    },
    {
      avatar: '/carlesgago.jpeg',
      avatarAlt: 'Carles Gago',
      name: 'Carles Gago',
      role: 'Sustainability Coordinator, NGO Xaloc',
      stars: 5,
      text: 'Working with Sergi at NGO Xaloc was a privilege. His creativity and clarity turned our sea turtle conservation efforts into powerful visual stories that connected with people. Thanks to his skills in video and science communication, we brought marine conservation closer to society in a way that truly made an impact.',
    },
    {
      avatar: '/mariopicazo.jpeg',
      avatarAlt: 'Mario Picazo',
      name: 'Mario Picazo',
      role: 'Meteorologist & Presenter, Mediaset',
      stars: 5,
      text: 'I worked with Sergi during the Oceania expedition in Panama and was impressed by his professionalism, communication skills and deep knowledge of climate topics. He managed interviews, research and storytelling with precision and care — a valuable asset to any science-driven project.',
    },
  ];
}
