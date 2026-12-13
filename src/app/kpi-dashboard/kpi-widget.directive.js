(function(){
'use strict';
angular.module('kpiDashboardModule').directive('kpiWidget',function(){
return{
restrict:'E',
scope:{label:'@',value:'@',icon:'@',trend:'@'},
template:'<div class="kpi-card"><div class="kpi-icon">{{icon}}</div><h3>{{label}}</h3><div class="kpi-value">{{value}}</div><div ng-if="trend" class="kpi-trend">{{trend}}</div></div>'
};
});
})();