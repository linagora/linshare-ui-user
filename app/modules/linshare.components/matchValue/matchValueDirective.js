angular
  .module('linshare.components')
  .directive('lsMatchValue', lsMatchValue);

function lsMatchValue() {
  return {
    restrict: 'A',
    scope: {},
    bindToController: {
      value: '<lsMatchValue'
    },
    require: {
      ngModel: 'ngModel'
    },
    controller: MatchValueController,
    controllerAs: 'matchValueVm'
  };
}

function MatchValueController() {
  const matchValueVm = this;

  matchValueVm.$onInit = $onInit;
  matchValueVm.$onChanges = $onChanges;

  function $onInit() {
    matchValueVm.ngModel.$validators.match = function(modelValue, viewValue) {
      return matchValueVm.ngModel.$isEmpty(viewValue) || viewValue === matchValueVm.value;
    };
  }

  function $onChanges(changes) {
    if (changes.value && !changes.value.isFirstChange()) {
      matchValueVm.ngModel.$validate();
    }
  }
}
