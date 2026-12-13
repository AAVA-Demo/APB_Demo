(function(){
'use strict';
angular.module('dashboardModule').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{title:'@',value:'=',icon:'@',color:'@'},
template:'<div class="kpi-card" style="border-left:4px solid {{color}}"><h3>{{title}}</h3><div class="value">{{value|currency:"₹":0}}</div></div>'
};
}]);
})();