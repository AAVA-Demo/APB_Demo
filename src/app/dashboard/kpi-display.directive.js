(function(){
'use strict';
angular.module('creditCardApp').directive('kpiDisplay',[function(){
return{
restrict:'E',
scope:{label:'@',value:'=',icon:'@',unit:'@'},
template:'<div class="kpi-card"><h3><span class="glyphicon {{icon}}"></span> {{label}}</h3><div class="value">{{unit}}{{value | number:0}}</div></div>'
};
}]);
})();