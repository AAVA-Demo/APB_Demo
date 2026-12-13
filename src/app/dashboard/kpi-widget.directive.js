(function(){
'use strict';
angular.module('app.dashboard').directive('kpiWidget',kpiWidget);
kpiWidget.$inject=[];
function kpiWidget(){
return{
restrict:'E',
scope:{value:'=',label:'@',icon:'@'},
template:'<div class="kpi-card"><div class="kpi-value">₹{{value|number:0}}</div><div class="kpi-label">{{label}}</div></div>'
};
}
})();