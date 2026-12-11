(function(){
'use strict';
angular.module('creditCardApp').directive('kpiCard',function(){
return{
restrict:'E',
scope:{title:'=',value:'=',icon:'='},
template:'<div class="kpi-card-wrapper"><div class="kpi-card"><span class="glyphicon {{icon}} kpi-icon"></span><h4>{{title}}</h4><div class="kpi-value">₹{{value | number:2}}</div></div></div>'
};
});
})();