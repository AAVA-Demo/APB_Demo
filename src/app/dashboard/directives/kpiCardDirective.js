(function(){
'use strict';
angular.module('creditCardApp.dashboard').directive('kpiCard',[function(){
return{restrict:'E',scope:{label:'@',value:'=',icon:'@'},template:'<div class="kpi-card"><div class="kpi-icon">{{icon}}</div><h3>{{label}}</h3><div class="kpi-value">{{value|currency}}</div></div>'};}]);
})();