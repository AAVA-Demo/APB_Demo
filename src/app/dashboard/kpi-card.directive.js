(function(){
'use strict';
angular.module('dashboardModule').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{label:'@',value:'=',icon:'@'},
templateUrl:'src/app/dashboard/kpi-card.template.html'
};
}]);
})();