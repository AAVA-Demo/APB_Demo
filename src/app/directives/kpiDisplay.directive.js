(function(){
'use strict';
angular.module('creditCardApp').directive('kpiDisplay',[function(){
return{
restrict:'E',
scope:{kpiData:'='},
templateUrl:'src/app/directives/kpiDisplay.template.html'
};
}]);
})();