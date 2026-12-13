(function(){
'use strict';
angular.module('creditCardDashboard').directive('dashboardKpiCard',[function(){
return{
restrict:'E',
scope:{
label:'@',
value:'=',
icon:'@',
unit:'@'
},
templateUrl:'src/app/modules/dashboard/views/dashboard-kpi-card.html'
};
}]);
})();