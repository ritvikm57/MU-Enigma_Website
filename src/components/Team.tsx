import { useState } from "react";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Facebook, Instagram, Linkedin, ChevronDown } from "lucide-react";
import { GitHubLogoIcon, TwitterLogoIcon } from "@radix-ui/react-icons";
import { buttonVariants } from "@/components/ui/button";

// Types
interface SociaNetworkslProps {
  name: string;
  url: string;
}

interface TeamProps {
  imageUrl: string;
  name: string;
  position: string;
  socialNetworks: SociaNetworkslProps[];
}

type TeamYear = "2024-2025" | "2025-2026";

// Social icon mapping
const socialIcon = (iconName: string) => {
  switch (iconName) {
    case "Linkedin":
      return <Linkedin size="20" />;
    case "Facebook":
      return <Facebook size="20" />;
    case "Instagram":
      return <Instagram size="20" />;
    case "Github":
      return <GitHubLogoIcon className="w-5 h-5" />;
    case "X":
      return <TwitterLogoIcon className="w-5 h-5" />;
    default:
      return null;
  }
};

// Data
const teamData: Record<TeamYear, TeamProps[]> = {
  "2024-2025": [
    {
      imageUrl: "https://i.ibb.co/BwJ8WwF/Screenshot-from-2024-09-22-01-51-07.png",
      name: "Ponnam Adithya Sai",
      position: "President",
      socialNetworks: [
        { name: "Instagram", url: "https://www.instagram.com/awwtithya/" },
        { name: "Linkedin", url: "https://www.linkedin.com/in/ponnam-adithya-sai/" },
        { name: "Github", url: "https://github.com/adiavolo" },
      ],
    },
    {
      imageUrl: "https://i.ibb.co/X2yMzZm/Screenshot-from-2024-09-22-01-46-08.png",
      name: "Cherith Reddy Yerabolu",
      position: "Vice President",
      socialNetworks: [
        {
          name: "Instagram",
          url: "https://www.instagram.com/cherith_reddy/",
        },
        {
          name: "Linkedin",
          url: "https://www.linkedin.com/in/cherith-reddy/",
        },
        {
          name: "X",
          url: "https://x.com/CherithReddyY",
        },
        {
          name: "Github",
          url: "https://github.com/ycherithreddy",
        }
      ],
    },
    {
      imageUrl: "https://i.ibb.co/Wp4jmty/image.png",
      name: "Aarnav Tandava",
      position: "Logistics and Committees Head",
      socialNetworks: [
        {
          name: "Linkedin",
          url: "https://www.linkedin.com/in/aarnav-tandava-730369322/",
        }
      ],
    },
    {
      imageUrl: "https://i.ibb.co/nPXG5HG/Screenshot-from-2024-09-22-01-52-45.png",
      name: "H Ravi Sankar",
      position: "AI / ML Head",
      socialNetworks: [
        {
          name: "Instagram",
          url: "https://www.instagram.com/ravih.rs",
        },
        {
          name: "Linkedin",
          url: "https://www.linkedin.com/in/hoskote-ravi-sankar-b5807b271",
        }
      ],
    },
    {
      imageUrl: "https://i.ibb.co/dP0HPdr/image.png",
      name: "Sai Tarun Vemuganti",
      position: "CompCoding Head",
      socialNetworks: [
        {
          name: "Instagram",
          url: "https://www.instagram.com/bot.tarun/",
        }
      ],
    },
    {
      imageUrl: "https://i.ibb.co/D9c29bB/image.png",
      name: "Anirudh Chamarthi",
      position: "SysAdmin",
      socialNetworks: [
        {
          name: "Instagram",
          url: "https://www.instagram.com/anirudh_chamarthi_1729/",
        },
        {
          name: "Linkedin",
          url: "https://www.linkedin.com/in/anirudh-chamarthi-43214b26b/",
        },
        {
          name: "Github",
          url: "https://github.com/DrResPekt",
        }
      ],
    },
    {
      imageUrl: "https://i.ibb.co/mB4qJLq/image.png",
      name: "Monisha Kollipara",
      position: "Research and Innovation Head",
      socialNetworks: [
        
      ],
    },
    {
      imageUrl: "https://i.ibb.co/g4GP9LV/image.png",
      name: "Pericherla Tejas Varma",
      position: "GameDev Head",
      socialNetworks: [
        {
          name: "Linkedin",
          url: "https://www.linkedin.com/in/pericherla-tejas-varma-a488b930b/"
        }
      ],
    },
    {
      imageUrl: "https://i.ibb.co/SxhZJBN/image.png",
      name: "Rishi Varma Vegesna",
      position: "Content Head",
      socialNetworks: [
        {
          name: "Instagram",
          url: "https://www.instagram.com/vrishivarma",
        }
      ],
    },
    {
      imageUrl: "https://i.ibb.co/mChpWHG/image.png",
      name: "Geethika Choudhary Yadlapalli",
      position: "Marketing & Design Head",
      socialNetworks: [
        {
          name: "Instagram",
          url: "https://www.instagram.com/geethu_05.05/",
        },
        {
          name: "Linkedin",
          url: "https://www.linkedin.com/in/geethika-y"
        }
      ],
    },
  ],
  "2025-2026": [
    
  ], // Will be populated later
};
// Main Component
export const Team = () => {
  const [selectedYear, setSelectedYear] = useState<TeamYear>("2024-2025");
  const teamList = teamData[selectedYear];

  return (
    <section id="team" className="container py-24 sm:py-32">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">
            Who
            <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
              {" "}We Are{" "}
            </span>
          </h2>
          <p className="mt-4 text-xl text-muted-foreground">
            Meet the Team for {selectedYear}
          </p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 bg-background border border-border rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors">
            {selectedYear}
            <ChevronDown className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {(["2024-2025", "2025-2026"] as TeamYear[]).map((year) => (
              <DropdownMenuItem key={year} onClick={() => setSelectedYear(year)}>
                {year}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {teamList?.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">
            Team members for {selectedYear} will be announced soon!
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 gap-y-10">
          {teamList.map(({ imageUrl, name, position, socialNetworks }, index) => (
            <Card
              key={name}
              className={`bg-muted/50 relative mt-8 flex flex-col justify-center items-center ${
                index <= teamList.length - 9 ? "lg:col-span-2" : ""
              }`}
            >
              <CardHeader className="mt-8 flex justify-center items-center pb-2">
                <img
                  src={imageUrl}
                  alt={`${name} ${position}`}
                  className="absolute -top-12 rounded-full w-24 h-24 aspect-square object-cover"
                />
                <CardTitle className="text-center">{name}</CardTitle>
                <CardDescription className="text-primary">
                  {position}
                </CardDescription>
              </CardHeader>

              {socialNetworks?.length > 0 && (
                <CardFooter className="flex gap-2">
                  {socialNetworks.map(({ name, url }) => (
                    <a
                      key={name}
                      rel="noreferrer noopener"
                      href={url}
                      target="_blank"
                      className={buttonVariants({ variant: "ghost", size: "sm" })}
                    >
                      <span className="sr-only">{name} icon</span>
                      {socialIcon(name)}
                    </a>
                  ))}
                </CardFooter>
              )}
            </Card>
          ))}
        </div>
      )}
    </section>
  );
};
