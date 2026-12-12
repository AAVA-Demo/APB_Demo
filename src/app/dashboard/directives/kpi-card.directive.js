(function(){
'use strict';
angular.module('creditCardDashboard').directive('kpiCard',function(){
return{
restrict:'E',
scope:{label:'@',value:'=',unit:'@'},
template:'<div class="kpi-card"><h3>{{label}}</h3><div class="value">{{value | number:2}} {{unit}}</div></div>'
};
});
})();