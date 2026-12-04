"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useAuthStore } from "@/lib/store/authStore";
import Icon from "@/components/Icon/Icon";
import type { Psychologist } from "@/types/psychologist";
import css from "./PsychologistCard.module.css";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getFavoriteIds,
  removeFavorite,
  addFavorite,
} from "@/lib/api/favorites";

interface PsychologistCardProps {
  psychologist: Psychologist;
  className?: string;
  children?: React.ReactNode;
}

export default function PsychologistCard({
  psychologist,
  className,
  children,
}: PsychologistCardProps) {
  const {
    id,
    name,
    avatar_url,
    experience,
    license,
    specialization,
    initial_consultation,
    about,
    rating,
    price_per_hour,
  } = psychologist;

  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();
  const sid = String(id);

  const { data: favoriteIds = [] } = useQuery({
    queryKey: ["favorite-ids"],
    queryFn: getFavoriteIds,
    enabled: !!user,
  });

  const isFavorite = !!user && favoriteIds.includes(sid);

  const { mutate, isPending } = useMutation({
    mutationFn: () => (isFavorite ? removeFavorite(sid) : addFavorite(sid)),

    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ["favorite-ids"] });
      const prev = queryClient.getQueryData<string[]>(["favorite-ids"]) ?? [];

      queryClient.setQueryData<string[]>(
        ["favorite-ids"],
        isFavorite ? prev.filter((x) => x !== sid) : [...prev, sid]
      );

      return { prev };
    },

    onError: (_error, _vars, ctx) => {
      queryClient.setQueryData(["favorite-ids"], ctx?.prev ?? []);
      toast.error("Something went wrong. Please try again");
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["favorite-ids"] });
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });

  const handleHeartClick = () => {
    if (!user) {
      toast.error("This feature is available only for authorized users");
      return;
    }
    mutate();
  };

  return (
    <motion.li className={`${css.card} ${className ?? ""}`}>
      <div className={css.avatarWrap}>
        <Image
          className={css.avatar}
          src={avatar_url}
          alt={name}
          width={96}
          height={96}
        />
        <span className={css.onlineDot} aria-hidden="true" />
      </div>

      <div className={css.content}>
        <div className={css.header}>
          <p className={css.role}>Psychologist</p>

          <div className={css.meta}>
            <span className={css.rating}>
              <Icon name="icon-star" size={16} className={css.star} />
              Rating: {rating}
            </span>

            <span>
              Price / 1 hour:{" "}
              <span className={css.price}>{price_per_hour}$</span>
            </span>

            <button
              type="button"
              className={`${css.heart} ${isFavorite ? css.heartActive : ""}`}
              aria-label={
                isFavorite ? "Remove from favorites" : "Add to favorites"
              }
              aria-pressed={isFavorite}
              disabled={isPending}
              onClick={handleHeartClick}
            >
              <Icon className={css.icon} name="icon-heart" size={26} />
            </button>
          </div>
        </div>

        <h3 className={css.name}>{name}</h3>

        <ul className={css.tags}>
          <li className={css.tagLabel}>
            Experience:<span>&nbsp;{experience}</span>
          </li>
          <li className={css.tagLabel}>
            License:<span>&nbsp;{license}</span>
          </li>
          <li className={css.tagLabel}>
            Specialization:
            <span>&nbsp;{specialization}</span>
          </li>
          <li className={css.tagLabel}>
            Initial consultation:
            <span>&nbsp;{initial_consultation}</span>
          </li>
        </ul>

        <p className={css.about}>{about}</p>

        <Link href={`/psychologists/${id}`} className={css.readMore}>
          Read more
        </Link>
        {children}
      </div>
    </motion.li>
  );
}
