(function(){
'use strict';
angular.module('kpiDashboard').directive('kpiWidget',function(){
return{
restrict:'E',
scope:{metric:'@',value:'=',unit:'@'},
template:'<div class="kpi-card"><h3>{{metric}}</h3><div class="value">{{value | number:2}} {{unit}}</div></div>'
};
});
})();