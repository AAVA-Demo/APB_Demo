(function(){'use strict';angular.module('dashboardModule').directive('kpiCard',kpiCard);function kpiCard(){return{restrict:'E',scope:{title:'=',value:'=',format:'='},template:'<div class="kpi-card">'+
'<h3>{{title}}</h3>'+
'<div class="value">{{formattedValue}}</div>'+
'</div>',link:function(scope){scope.$watch('value',function(){if(scope.format==='currency'){scope.formattedValue='₹'+(scope.value||0).toLocaleString('en-IN',{minimumFractionDigits:0,maximumFractionDigits:0});}else{scope.formattedValue=(scope.value||0).toLocaleString();}});}};}}());