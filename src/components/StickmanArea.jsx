//flex-1 grows to fill available space
//items-end means aligned to bottom
//
function StickmanArea() {

  return (

    <div
      className="
      flex
      items-end
      justify-between
      w-full
      flex-1
      mb-8
      "
    >

      {/* NOOSE */}

      <div
        className="
        flex
        flex-col
        items-center
        "
      >

        {/* TOP BAR */}

        <div className="w-32 h-2 bg-black" />

        {/* ROPE */}

        <div className="w-1 h-32 bg-black" />

        {/* LOOP */}

        <div
          className="
          w-10
          h-10
          border-4
          border-black
          rounded-full
          "
        />

      </div>

      {/* STICKMAN */}

      <div
        className="
        flex
        flex-col
        items-center
        "
      >

        {/* HEAD */}

        <div
          className="
          w-12
          h-12
          border-4
          border-black
          rounded-full
          "
        />

        {/* BODY */}

        <div className="w-1 h-20 bg-black" />

        {/* ARMS */}

        <div className="w-20 h-1 bg-black -mt-14" />

        {/* LEGS */}

        <div className="flex gap-6 -mt-1">

          <div className="w-1 h-16 bg-black rotate-12" />

          <div className="w-1 h-16 bg-black -rotate-12" />

        </div>

      </div>

    </div>

  );

}

export default StickmanArea;