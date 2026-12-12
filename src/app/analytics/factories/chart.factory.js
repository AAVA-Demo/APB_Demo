(function(){
'use strict';
angular.module('creditCard.analytics').factory('ChartFactory',[function(){
return{createPieChart:function(ctx,labels,data,title){
return new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:true,plugins:{title:{display:true,text:title},legend:{position:'bottom'}}}});},createLineChart:function(ctx,labels,data,title){
return new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Total Spend',data:data,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:true,plugins:{title:{display:true,text:title},legend:{position:'bottom'}},scales:{y:{beginAtZero:true}}}});}};
}]);
})();