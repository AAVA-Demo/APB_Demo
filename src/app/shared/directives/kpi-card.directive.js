(function(){'use strict';angular.module('creditCardApp').directive('kpiCard',[function(){return{restrict:'E',scope:{label:'=',value:'=',currency:'=',icon:'='},template:'<div class="panel panel-primary">'+
'<div class="panel-heading">'+
'<span class="glyphicon {{icon}}"></span> {{label}}'+
'</div>'+
'<div class="panel-body">'+
'<h3>{{value | currency:currency}}</h3>'+
'</div>'+
'</div>'};}]);})();