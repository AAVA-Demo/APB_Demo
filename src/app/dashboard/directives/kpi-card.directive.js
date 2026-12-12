(function(){
'use strict';
angular.module('dashboardModule').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{label:'@',value:'=',icon:'@'},
template:'<div class="kpi-card"><h3>{{value | currency:"₹":0}}</h3><p>{{label}}</p></div>'
};
}]);
})();