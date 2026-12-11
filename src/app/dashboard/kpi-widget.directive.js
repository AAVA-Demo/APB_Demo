angular.module('dashboard.kpi').directive('kpiWidget',function(){return{restrict:'E',scope:{metric:'='},template:'<div class="kpi-card">'+
'<div class="kpi-icon"><span class="glyphicon {{metric.icon}}"></span></div>'+
'<div class="kpi-value">{{metric.unit}}{{metric.value | number:2}}</div>'+
'<div class="kpi-label">{{metric.label}}</div>'+
'<div class="kpi-trend" ng-class="metric.trend">'+
'<span ng-if="metric.trend===\'up\'">▲ Increased</span>'+
'<span ng-if="metric.trend===\'down\'">▼ Decreased</span>'+
'<span ng-if="metric.trend===\'stable\'">— Stable</span>'+
'</div>'+
'</div>',link:function(scope,element,attrs){element.addClass('kpi-widget-container');}};});