(function(){
'use strict';
angular.module('dashboardModule').directive('kpiWidget',[function(){
return{
restrict:'E',
scope:{label:'@',value:'=',prefix:'@'},
template:'<div class="kpi-card"><h3>{{label}}</h3><div class="kpi-value">{{prefix}}{{value|number:2}}</div></div>'
};
}]);
})();