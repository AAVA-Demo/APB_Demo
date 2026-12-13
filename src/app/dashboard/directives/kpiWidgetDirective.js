(function(){'use strict';angular.module('dashboardModule').directive('kpiWidget',function(){return{restrict:'E',scope:{title:'@',value:'=',icon:'@',format:'@'},template:'<div class="kpi-widget">'+
'<div class="kpi-icon">{{icon}}</div>'+
'<h3>{{title}}</h3>'+
'<div class="kpi-value">{{formattedValue}}</div>'+
'</div>',link:function(scope){scope.$watch('value',function(newVal){if(scope.format==='currency'){scope.formattedValue='$'+(newVal||0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');}else if(scope.format==='number'){scope.formattedValue=(newVal||0).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,',');}else{scope.formattedValue=newVal||0;}});}};});})();