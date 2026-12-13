(function(){
'use strict';
angular.module('cardManagementModule').directive('trendChart',[function(){
return{
restrict:'E',scope:{trends:'='},template:'<canvas id="trendChart" class="trend-chart"></canvas>',link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('trends',function(newVal){
if(newVal&&newVal.trends){
var labels=newVal.trends.map(function(t){return t.month;});
var data=newVal.trends.map(function(t){return t.totalSpend;});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#3498db',backgroundColor:'rgba(52,152,219,0.1)',borderWidth:2,fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return'$'+value;}}}]}}});
}
});
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();