'use client';

import Link from 'next/link';
import { Fragment } from 'react';
import { usePathname } from 'next/navigation';
import { Title } from 'rizzui/typography';
import cn from '@core/utils/class-names';
import StatusBadge from '@core/components/get-status-badge';
import { getMenuItems } from '@/layouts/hydrogen/menu-items';
import { useSession } from 'next-auth/react';

export function SidebarMenu() {
  const { data: session } = useSession();
  const role = session?.user?.role || 'user';
  const menuItems = getMenuItems(role);

  const pathname = usePathname();

  return (
    <div className="mt-4 pb-3 3xl:mt-6">
      {menuItems.map((item, index) => {
        const isActive = pathname === (item?.href as string);

        return (
          <Fragment key={item.name + '-' + index}>
            {item?.href ? (
              <Link
                href={item?.href}
                className={cn(
                  'group relative mx-3 my-0.5 flex items-center justify-between rounded-md px-3 py-2 font-medium capitalize lg:my-1 2xl:mx-5 2xl:my-2',
                  isActive
                    ? 'before:top-2/5 text-primary before:absolute before:-start-3 before:block before:h-4/5 before:w-1 before:rounded-ee-md before:rounded-se-md before:bg-primary 2xl:before:-start-5'
                    : 'text-gray-700 transition-colors duration-200 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-700/90'
                )}
              >
                <div className="flex items-center truncate">
                  {item?.icon && (
                    <span
                      className={cn(
                        'me-2 inline-flex size-5 items-center justify-center rounded-md [&>svg]:size-5',
                        isActive
                          ? 'text-primary'
                          : 'text-gray-800 dark:text-gray-500 dark:group-hover:text-gray-700'
                      )}
                    >
                      {item?.icon}
                    </span>
                  )}
                  <span className="truncate">{item.name}</span>
                </div>
                {/* {item?.badge?.length ? (
                  <StatusBadge status={item?.badge} />
                ) : null} */}
              </Link>
            ) : (
              <Title
                as="h6"
                className={cn(
                  'mb-2 truncate px-6 text-xs font-normal uppercase tracking-widest text-gray-500 2xl:px-8',
                  index !== 0 && 'mt-6 3xl:mt-7'
                )}
              >
                {item.name}
              </Title>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
