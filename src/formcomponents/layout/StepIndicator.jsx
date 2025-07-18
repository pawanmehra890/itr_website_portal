"use client"

export default function StepIndicator({ currentStep, totalSteps }) {
  const currentStepNumber = Math.floor(currentStep)

  return (
    <div className="flex items-center justify-center mb-8">
      {Array.from({ length: totalSteps }, (_, i) => (
        <div key={i} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              currentStepNumber > i + 1
                ? "bggreen text-white"
                : currentStepNumber === i + 1
                  ? "bgblue text-white"
                  : "bg-gray-200 text-gray-600"
            }`}
          >
            {i + 1}
          </div>
          {i < totalSteps - 1 && (
            <div className={`w-12 h-1 mx-2 ${currentStepNumber > i + 1 ? "bggreen" : "bg-gray-200"}`} />
          )}
        </div>
      ))}
    </div>
  )
}
