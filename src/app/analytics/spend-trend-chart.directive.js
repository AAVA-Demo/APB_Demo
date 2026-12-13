(function(){
'use strict';
angular.module('creditCardApp').directive('spendTrendChart',[function(){
return{
restrict:'E',
scope:{trendData:'='},
template:'<canvas id="spendTrendCanvas" width="400" height="200"></canvas>',
link:function(scope,element){
var chart=null;
scope.$watch('trendData',function(newData){
if(newData&&newData.length>0){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
if(chart)chart.destroy();
var labels=newData.map(function(d){return d.month;});
var data=newData.map(function(d){return d.totalAmount;});
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Spend Trend',data:data,borderColor:'rgb(54,162,235)',fill:false}]},options:{responsive:true}});
}
});
}
};
}]);
})();