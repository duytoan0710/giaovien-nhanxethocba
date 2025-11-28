
import { type Role } from './types';
import {
  UserGroupIcon,
  AcademicCapIcon,
  BriefcaseIcon,
  UserIcon,
  UsersIcon,
  DocumentPlusIcon,
  BookOpenIcon,
  BuildingLibraryIcon,
  HeartIcon,
  CakeIcon,
  WrenchScrewdriverIcon,
} from './components/Icons';

export const ROLES: Role[] = [
  {
    id: 'bgh',
    name: 'Ban giám hiệu',
    icon: UserGroupIcon,
  },
  {
    id: 'head_of_dept',
    name: 'Tổ trưởng chuyên môn',
    icon: BriefcaseIcon,
  },
  {
    id: 'teacher',
    name: 'Giáo viên',
    icon: AcademicCapIcon,
  },
  {
    id: 'student',
    name: 'Học sinh',
    icon: UserIcon,
  },
  {
    id: 'parent',
    name: 'Phụ huynh',
    icon: UsersIcon,
  },
  {
    id: 'admissions',
    name: 'Phòng tuyển sinh',
    icon: DocumentPlusIcon,
  },
  {
    id: 'academic_affairs',
    name: 'Học vụ',
    icon: BookOpenIcon,
  },
  {
    id: 'librarian',
    name: 'Quản lý thư viện',
    icon: BuildingLibraryIcon,
  },
  {
    id: 'nurse',
    name: 'Phòng y tế',
    icon: HeartIcon,
  },
  {
    id: 'canteen',
    name: 'Bếp ăn',
    icon: CakeIcon,
  },
  {
    id: 'equipment',
    name: 'Phòng thiết bị',
    icon: WrenchScrewdriverIcon,
  },
];
