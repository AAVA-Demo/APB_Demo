(function(){
'use strict';
angular.module('creditCardDashboard').directive('kpiCard',[function(){
return{restrict:'E',scope:{title:'@',value:'=',icon:'@',color:'@'},template:'<div class="kpi-card" style="border-left:4px solid {{color}}"><div class="kpi-icon"><span class="glyphicon {{icon}}"></span></div><div class="kpi-content"><h4>{{title}}</h4><h2>{{value|currency}}</h2></div></div>'};
}]);
})();