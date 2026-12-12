(function(){
'use strict';
angular.module('creditCardApp').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{title:'=',value:'=',type:'='},
template:'<div class="kpi-card {{type}}"><h3>{{title}}</h3><div class="value">₹{{value | number:2}}</div></div>'
};
}]);
})();