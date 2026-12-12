(function(){
'use strict';
angular.module('creditCard.dashboard').directive('kpiCard',[function(){
return{restrict:'E',scope:{label:'@',value:'=',icon:'@'},template:'<div class="kpi-card"><div class="icon">{{icon}}</div><h3>{{label}}</h3><div class="value">₹{{value | number:2}}</div></div>'};
}]);
})();