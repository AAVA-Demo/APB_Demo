(function(){
'use strict';
angular.module('creditCard.dashboard').directive('kpiWidget',[function(){
return{
restrict:'E',
scope:{label:'@',value:'=',icon:'@'},
templateUrl:'src/app/dashboard/views/kpi-widget.html'
};
}]);
})();