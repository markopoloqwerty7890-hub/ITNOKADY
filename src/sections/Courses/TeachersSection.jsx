import RobotAnchor from "../../components/Robot/RobotAnchor";
import TiltCard from "../../components/TiltCard/TiltCard";
import { TEACHERS } from "../../constants/coursesCatalog";
import { getAssetSrc } from "../../lib/asset-src";

export default function TeachersSection() {
  return (
    <section className="w-full py-14">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-16 xl:pt-[16px] xl:pb-[56px]">
        <div className="text-center">
          <p className="text-[16px] font-medium uppercase text-[#d30b22] sm:text-[18px] xl:text-[20px]">
            НАШИ ПРЕПОДАВАТЕЛИ
          </p>
          <h2 className="mt-[10px] text-[28px] font-medium leading-tight text-black sm:text-[34px] xl:text-[40px]">
            Опытные специалисты
          </h2>
        </div>

        <div className="mt-8 flex justify-center xl:mt-[40px]">
          <RobotAnchor
            id="course-teachers"
            mode="local"
            pose="neutral"
            enterSide="right"
            className="h-[132px] w-[122px] sm:h-[184px] sm:w-[172px] xl:h-[268px] xl:w-[250px] "
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:mt-[63px] xl:grid-cols-3 xl:gap-[20px]">
          {TEACHERS.map((teacher) => (
            <TiltCard
              as="article"
              maxTilt={12}
              lift={-4}
              key={teacher.id}
              className="flex items-center gap-[15px] rounded-[10px] border border-black/25 bg-white p-[20px] shadow-[0px_15px_15px_0px_rgba(0,0,0,0.25)]"
            >
              <img
                src={getAssetSrc(teacher.avatar)}
                alt={teacher.name}
                width={88}
                height={88}
                className="size-[88px] shrink-0 rounded-full object-cover"
              />

              <div className="min-w-0 flex-1">
                <h3 className="text-[22px] font-medium leading-tight text-black xl:text-[24px]">
                  {teacher.name}
                </h3>
                <p className="mt-1 text-[16px] font-normal leading-snug text-[#757575] xl:text-[20px]">
                  {teacher.role}
                </p>
                <p className="mt-[14px] text-[16px] font-normal leading-snug text-[#757575] xl:text-[20px]">
                  {teacher.experience}
                </p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
