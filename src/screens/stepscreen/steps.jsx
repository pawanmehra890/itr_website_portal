  export const RnderStepIndicator = ({currentStep}) => {
    const totalSteps = 8
    const currentStepNumber = Math.min(currentStep, totalSteps)

    return (
      <div className="flex items-center justify-center mb-8">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div key={i} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStepNumber > i + 1
                  ? "bg-green-500 text-white"
                  : currentStepNumber === i + 1
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}
            >
              {i + 1}
            </div>
            {i < totalSteps - 1 && (
              <div className={`w-12 h-1 mx-2 ${currentStepNumber > i + 1 ? "bg-green-500" : "bg-gray-200"}`} />
            )}
          </div>
        ))}
      </div>
    )
  }